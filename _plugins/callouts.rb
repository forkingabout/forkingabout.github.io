# frozen_string_literal: true

# GitHub-style callouts for posts and pages.
#
# Write them in Markdown like this:
#
#   > [!NOTE]
#   > Useful information the reader should know.
#
#   > [!WARNING] OPSEC
#   > An optional title can follow the marker on the same line.
#
# Types: NOTE, TIP, IMPORTANT, WARNING, CAUTION (any letter case).
# Obsidian's fold markers ([!NOTE]- and [!NOTE]+) are accepted and ignored.
#
# This runs after Markdown is converted to HTML and before the layout is
# applied, so callouts also appear in the RSS feed. Custom plugins run because
# the site is built by .github/workflows/pages.yml; GitHub's "deploy from a
# branch" mode would skip this file and show plain quotes instead.

module ForkCallouts
  TYPES = {
    "note"      => "Note",
    "tip"       => "Tip",
    "important" => "Important",
    "warning"   => "Warning",
    "caution"   => "Caution",
  }.freeze

  # Small inline icons (16x16, stroke uses currentColor).
  ICONS = {
    "note"      => '<circle cx="8" cy="8" r="6.25"/><path d="M8 7.25v4"/><circle cx="8" cy="4.9" r=".6" fill="currentColor" stroke="none"/>',
    "tip"       => '<path d="M5.75 10.5c-1.1-.85-1.75-2.05-1.75-3.4a4 4 0 0 1 8 0c0 1.35-.65 2.55-1.75 3.4v1.25h-4.5z"/><path d="M6.25 14h3.5"/>',
    "important" => '<path d="M2.25 3.25h11.5v7.5H8.5L5.25 13.5v-2.75h-3z"/><path d="M8 5.25v2.5"/><circle cx="8" cy="9.4" r=".6" fill="currentColor" stroke="none"/>',
    "warning"   => '<path d="M8 2.25 14.25 13.25H1.75z"/><path d="M8 6.5v3"/><circle cx="8" cy="11.4" r=".6" fill="currentColor" stroke="none"/>',
    "caution"   => '<path d="M5.4 1.75h5.2l3.65 3.65v5.2l-3.65 3.65H5.4L1.75 10.6V5.4z"/><path d="M8 4.75v3.75"/><circle cx="8" cy="10.9" r=".6" fill="currentColor" stroke="none"/>',
  }.freeze

  # Matches a blockquote whose first paragraph starts with [!TYPE], plus an
  # optional title on the same line. Group 4 tells us whether the marker line
  # ended the paragraph (</p>) or the paragraph carries on (newline / <br>).
  OPENING = %r{
    <blockquote>\s*<p>
    \[!(note|tip|important|warning|caution)\][+-]?
    [ \t]*([^\n<]*?)[ \t]*
    (</p>|<br\s*/?>\s*|\n)
  }xi.freeze

  def self.icon(type)
    %(<svg class="callout-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" ) +
      %(stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ) +
      %(aria-hidden="true" focusable="false">#{ICONS[type]}</svg>)
  end

  def self.render(html)
    return html unless html.include?("[!")

    html.gsub(OPENING) do
      type = Regexp.last_match(1).downcase
      title = Regexp.last_match(2).strip
      ending = Regexp.last_match(3)
      title = TYPES[type] if title.empty?

      opening = %(<blockquote class="callout callout-#{type}">) +
                %(<p class="callout-title">#{icon(type)}<span>#{title}</span></p>)
      # If the paragraph carried on after the marker line, reopen it for the body.
      ending.start_with?("</p") ? opening : "#{opening}\n<p>"
    end
  end
end

Jekyll::Hooks.register [:pages, :documents], :post_convert do |doc|
  next unless doc.respond_to?(:output_ext) && doc.output_ext == ".html"
  next if doc.content.nil?

  doc.content = ForkCallouts.render(doc.content)
end
