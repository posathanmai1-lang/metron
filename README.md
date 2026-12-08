# Metron

Metron is a student dashboard for checking your timetable, planning attendance and getting a resume ready for applications. This repository contains a standalone browser demo with a fictional campus and student.

[Try the interactive demo](https://posathanmai1-lang.github.io/metron/)

![Metron dashboard showing attendance and a sample class in progress](docs/screenshots/today.png)

## Explore the demo

- **Today** shows a sample attendance summary and the class in progress at a fixed demo time.
- **Leave planner** lets you select nonconsecutive dates as present or leave and see the effect of their scheduled periods. Try marking December 9 present and December 18 as leave.
- **Resume Studio** lets you switch styles and print or save a fictional resume as a PDF.

![Leave planner with selected dates and projected attendance](docs/screenshots/planner.png)

## Run it locally

Clone the repository, open a terminal in it and start a local web server.

~~~sh
git clone https://github.com/posathanmai1-lang/metron.git
cd metron
python -m http.server 8000
~~~

Open [localhost on port 8000](http://localhost:8000). The demo uses plain HTML, CSS and JavaScript. Its calculations can be tested with Node.js using `node --test`.

## Privacy and attribution

The demo runs entirely in your browser. It uses fictional names, records and resume details. It has no sign-in, analytics, data uploads or live campus connection.

The production Metron Android app is an independent student project with an unofficial connection to My Camu for student academic data. Metron is unaffiliated with CAMU or any university. This repository distributes the demo under the [MIT License](LICENSE).

See [Contributing](CONTRIBUTING.md) to help with the demo or [Security](SECURITY.md) to report a vulnerability privately.
