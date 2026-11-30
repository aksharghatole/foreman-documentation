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

To test full site with guides, use the Makefile in the root directory.
See [README](../README.md) for more information.
