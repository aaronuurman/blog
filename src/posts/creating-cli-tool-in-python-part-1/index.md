---
title: Creating a CLI tool in Python - part 1
date: 2019-10-28
image: ./cli.jpg
imageAuthor:
  [
    'Lenny Kuhne',
    'https://unsplash.com/@lennykuhne?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
  ]
imageProvider:
  [
    'Unsplash',
    'https://unsplash.com/s/photos/command-line?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
  ]
tags:
  - automation
resources:
  [
    [
      'https://www.youtube.com/watch?v=Izx3-KSuaM8',
      'Building Great CLI Experiences in Node - Jeff Dickey, Heroku',
    ],
    ['https://www.python.org/', 'Python'],
    ['https://palletsprojects.com/p/click', 'Click package for CLI creation'],
    ['https://pip.pypa.io/en/stable', 'Python Package Installer'],
    ['https://pypi.org/project/setuptools/', 'Setuptools'],
    [
      'https://github.com/aaronuurman/assistant',
      'GitHub repository for this post series',
    ],
  ]
published: true
---

This is the first post of automation series, I will create multiple posts about how to automate tasks using the CLI tool. All the resources and software used are linked under the blog post "Resources available" section. In this post, I'm going to set-up a project for my CLI tool and create a "Hello World!" command.

### What is a CLI?

Command-line interface (CLI) provides a possibility to interact with the computer using successive lines of text that are invoked through the command-line.
As a developer I use CLI tools daily, they are simple to use and often fits my need.<br />
When I did a bit of research about how to build a great CLI experience I discovered a Jeff Dickey presentation <a href="https://www.youtube.com/watch?v=Izx3-KSuaM8" target='blank'>Building Great CLI Experiences in Node</a>. I strongly suggest to check it out.

### Tooling

For this project I'm going to use Python as a programming language. When looking for
a framework for creating CLI tools in Python, I discovered an open-source package
called [Click](https://palletsprojects.com/p/click/). I think Click provides all I need for this project.
<br />
To install our tool I'm going to use [Python Package Installer a.k.a. pip](https://pip.pypa.io/en/stable/)
and package that makes installing easier - [Setuptools](https://pypi.org/project/setuptools/).
To get these tools installed just follow the documentation on each webpage.

### Project structure

```bash
assistant/
|-- README.md
|-- assistant.py
|-- install-dev.sh
|-- setup.py
```

### assistant.py

This file is an entry point to the CLI tool.

```python
def cli():
    print ('Hello World!')
```

### setup.py

This is a setup file needed for Setuptools to make this project installable.
In this file, I defined a package name, version, the Python modules that should be installed, dependencies that Setuptools needs to install and entry points.

```python
from setuptools import setup

setup(
    name='Assistant-Cli',
    version='0.0.1',
    py_modules=['assistant'],
    install_requires=[
        'Click'
    ],
    entry_points='''
        [console_scripts]
        assistant=assistant:cli
    '''
)
```

### install-dev.sh

This file will contain a script to install an editable package for development.
The script will use a Python Package Installer to install this tool for the current user.

### Installing and running

This is all I need to get this project print "Hello World!", now try to run it.<br />
First let's install the project as CLI tool using the following command in the project directory.

```bash
bash install-dev.sh

or

./install-dev.sh
```

To check if a package got installed following command can be used:

```bash
pip3 list
```

And the output should contain 'Assistant-Cli'.<br />
To run the project simply type `assistant` and this will print "Hello World!".

### Summary

In this post, I created an initial project structure, defined a setup.py file for package installer and made the CLI tool to print "Hello World!".<br />
In the next post, I will define basic business logic for assistant and write a first part of the logic - defining the first command and doing some validation for arguments.<br />
This project code is available in <a href="https://github.com/aaronuurman/assistant" target='blank'>GitHub</a>.
