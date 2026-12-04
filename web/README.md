# Foreman documentation site

This README explains how to work with the documentation website, including how to update the website and generate a local preview for testing.

Uses [nanoc](https://nanoc.app) site generator.

Synopsis:

	$ bundle config set --local path 'vendor/bundle'
	$ bundle install
	$ bundle exec nanoc compile

For auto-reloading do:

	$ bundle exec nanoc live

To listen on all interfaces:

	$ bundle exec nanoc live -o \*

To perform a HTML validation check:

	$ bundle exec nanoc check

Navigate to `http://localhost:3000` to test the result.

To edit the main menu, update `content/js/nav.js`. The shared
`layouts/nav.html.erb` template loads this script across the website. Run
`bundle exec nanoc live` and refresh the browser to preview the change, or run
`bundle exec nanoc compile` to regenerate the static site output.

To test the full site with guides, run `make html serve` from the repository root.
This builds the HTML guides and serves them together with the static site at
`http://localhost:5000`. For a faster single-guide preview, run
`make build-foreman-el serve` instead. Set `PORT=5008` before either command
to use a different port. See the [root README](../README.md) for prerequisites
and other build targets.
