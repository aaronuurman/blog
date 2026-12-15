---
title: Less
date: 2017-02-24
image: ./less.jpg
imageAuthor:
  [
    'Jess @ Harper Sunday',
    'https://unsplash.com/@harpersunday?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
  ]
imageProvider:
  [
    'Unsplash',
    'https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
  ]
tags:
  - weekend project
  - web tech
resources:
  [
    ['https://lesscss.org/', 'Less website'],
    ['https://www.tutorialspoint.com/less/', 'A good less tutorials'],
    ['https://codepen.io/aaronuurman/pen/YZPYbW', 'Custom 404 on CodePen'],
    ['https://github.com/aaronuurman/learning-less', 'Custom 404 on GitHub'],
  ]
published: true
---

I'm testing new study flow, the plan is to push myself to next level and expand
my toolbox. So, I'm searching new web development technologies and trying to use
them and figure out what problem they solve. I try to do this in every weekend,
so this section will be called weekend projects. Every project will be in a
different branch but may contain previous project code. The blog posts will not
be step by step tutorials, they will be more like notes and definition about
what I learned. If yo read these post, and find some mistakes - then please let
me know in comments. So now let's learn less :)

## About Less

### What is Less?

Less is a CSS pre-processor that allows developer make CSS more maintainable by
extending CSS language with new features, like variables, mixins, functions and
so on. Less runs inside a node, browser, and Rhino.

### Why use Less?

A developer can easily create a cleaner, cross-browser friendly CSS. More
maintainable (variables). Less makes CSS modular.

I'm not going through an installation process because it depends on what
operating system you use. You can check out how to do it from here:
https://lesscss.org.

## Basic overview

### Define variables

Less allows a developer to define a variable, so it could be used in many
places. To define the variable, use @ symbol and a colon.

```less
@light-green: #a5d6a7;
```

### Nesting

This is my favorite part, with less you can organize code with nesting. It
allows you to make CSS more module. The syntax is familiar to programmers, it's
almost like creating classes.

```less {numberLines: true}
header {
  h2 {
    font-size: 20px;
    color: @light-green;
  }
}
```

Less provides also a way to nest directives.

```less {numberLines: true}
.wrapper {
  @media screen {
    color: dodgerblue;
  }
  @media (min-width: 1024px) {
    color: lightseagreen;
  }
}
```

### Mixins

Mixins are a group of properties, that allows you to use another class
properties. They are like functions in a programming language.

```less {numberLines: true}
.notification {
  p {
    color: #fff;
  }

  text-align: center;
  border: 2px solid @border-color;
  background: @notifications-bg;
  margin: 10px;
  width: 30%;
}

.notification-sm {
  .notification;
  font-size: 20px;
  padding: 10px;
}

.notification-md {
  .notification;
  font-size: 30px;
  padding: 20px;
}
```

### Operations

Here is an example of simple operation.

```less {numberLines: true}
@btn-text: #fff;
@btn-padding: 50px;
@btn-with: 120px;

.btn {
  background: @btn-bg;
  color: @btn-text;
  padding: @btn-padding;
  width: @btn-with;
  text-align: center;
}

.btn-sm {
  .btn;
  padding: @btn-padding - 35;
}

.btn-lg {
  .btn;
  padding: @btn-padding + 10;
  background: @btn-bg * 2;
}
```

I'm not going to be more specific about Less because I'm running out of time.
But If you are interested, go check out their website - they have pretty good
documentation. I played an hour with less and here is my end result of this
project is custom 404 (link's are down below).

At the end, I would say I'm going to start using this in my everyday life from
now because it's makes writing CSS easier and faster. The code looks clean and
maintainable, so go and check it out, maybe you will like this too.
