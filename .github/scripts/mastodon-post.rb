# Announces a blog post on Mastodon: title, excerpt, link and the feature picture.
# Usage: PUBLISH=true MASTODON_URL=https://... MASTODON_TOKEN=... ruby mastodon-post.rb _posts/DATE-NAME.md
# Then adds the id of the Mastodon post to the front matter: the blog post links to it and shows the replies.
# Without PUBLISH=true it only prints the text. Run it in the root of the repository.

require "date"
require "json"
require "net/http"
require "yaml"

$stdout.sync = true

MAX_LENGTH = 500 # limit of mastodon.social
URL_LENGTH = 23  # Mastodon counts every link as 23 characters
WAIT_MINUTES = 20
IMAGE_TYPES = { ".png" => "image/png", ".jpg" => "image/jpeg", ".jpeg" => "image/jpeg", ".gif" => "image/gif" }

def load_yaml(text)
  YAML.safe_load(text, permitted_classes: [Date, Time])
end

# Sends a request with the access token; stops the script when Mastodon refuses it
def mastodon(request)
  request["Authorization"] = "Bearer #{ENV["MASTODON_TOKEN"]}"
  response = Net::HTTP.start(request.uri.host, request.uri.port, use_ssl: request.uri.scheme == "https") do |http|
    http.request(request)
  end
  abort "Mastodon answered #{response.code}: #{response.body}" unless response.is_a?(Net::HTTPSuccess)
  response
end

# Uploads a picture and returns its id
def upload(picture, alt)
  request = Net::HTTP::Post.new(URI("#{ENV["MASTODON_URL"]}/api/v2/media"))
  type = IMAGE_TYPES[File.extname(picture).downcase]
  File.open(picture, "rb") do |file|
    form = [["file", file, { filename: File.basename(picture), content_type: type }], ["description", alt]]
    request.set_form(form, "multipart/form-data")
    response = mastodon(request)
    id = JSON.parse(response.body)["id"]
    # 202 and 206: Mastodon is still processing the picture
    until response.code == "200"
      sleep 2
      response = mastodon(Net::HTTP::Get.new(URI("#{ENV["MASTODON_URL"]}/api/v1/media/#{id}")))
    end
    return id
  end
end

# Adds the block that _includes/comments.html needs to the end of the front matter
def add_comments(file, post)
  start, front_matter, content = File.read(file, encoding: "UTF-8").split(/^---\s*?\n/, 3)
  front_matter += <<~YAML
    comments:
      host: #{URI(ENV["MASTODON_URL"]).host}
      username: #{post["account"]["username"]}
      id: #{post["id"]}
  YAML
  File.write(file, [start, front_matter, content].join("---\n"))
end

file = ARGV[0]
front_matter = load_yaml(File.read(file, encoding: "UTF-8").split(/^---\s*$/)[1])
if front_matter["published"] == false
  puts "#{file} is not published, skipped"
  exit
end

# The same address as "permalink" in _config.yml: /pages/:categories/:title/
name = File.basename(file, ".md").sub(/^\d+-\d+-\d+-/, "")
path = ["pages", *front_matter["categories"].to_s.split, name].join("/")
url = "#{load_yaml(File.read("_config.yml"))["url"]}/#{path}/"

title = front_matter["title"].strip
excerpt = front_matter["excerpt"].to_s.split.join(" ")
space = MAX_LENGTH - URL_LENGTH - title.length - 4 # two empty lines
excerpt = excerpt[0, space - 1].sub(/\s+\S*$/, "") + "…" if excerpt.length > space
status = [title, excerpt, url].reject(&:empty?).join("\n\n")
puts status

image = front_matter["image"] || {}
picture = "images/#{image["feature"]}" if image["feature"]
alt = image["alt"].to_s
puts "Picture: #{picture || "none"}", "Alt text: #{alt.empty? ? "none" : alt}"

exit if ENV["PUBLISH"] != "true"
if front_matter["comments"]
  puts "#{file} is on Mastodon already (comments in the front matter), skipped"
  exit
end

# The link must work when the post appears, so GitHub Pages must have the page first
deadline = Time.now + WAIT_MINUTES * 60
until Net::HTTP.get_response(URI(url)).is_a?(Net::HTTPSuccess)
  abort "#{url} is not online after #{WAIT_MINUTES} minutes" if Time.now > deadline
  sleep 15
end

form = { status: status, language: "en" }
form["media_ids[]"] = upload(picture, alt) if picture
request = Net::HTTP::Post.new(URI("#{ENV["MASTODON_URL"]}/api/v1/statuses"))
request["Idempotency-Key"] = url # a repeated request does not make a second post
request.set_form_data(form)
post = JSON.parse(mastodon(request).body)
puts "Published: #{post["url"]}"
add_comments(file, post)
