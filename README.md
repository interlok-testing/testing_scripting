# Scripting Testing

[![GitHub tag](https://img.shields.io/github/tag/interlok-testing/testing_scripting.svg)](https://github.com/interlok-testing/testing_scripting/tags)
[![license](https://img.shields.io/github/license/interlok-testing/testing_scripting.svg)](https://github.com/interlok-testing/testing_scripting/blob/develop/LICENSE)
[![Actions Status](https://github.com/interlok-testing/testing_scripting/actions/workflows/gradle-publish.yml/badge.svg)](https://github.com/interlok-testing/testing_scripting/actions)

## What it does

This project demonstrates with a working example of the Scripting optional component. It
consists of a single channel and multiple workflows that triggers when a GET request is sent to the URL:

| URL                              | Description
|----------------------------------|---------------|
| http://localhost:8081/scripting1 | Test <embedded-scripting-service>
| http://localhost:8081/scripting2 | Test <scripting-service>
| http://localhost:8081/scripting3 | Test conditional <function\>

### <embedded-scripting-service>
Demonstrates using an inline script to modify the inflight message's metadata.

### <scripting-service>
Demonstrates using a script on the file system to modify the inflight message's metadata.

### <function\>
Demonstrates using a function conditional to implement if-then-otherwise logic. Accessing http://localhost:8081/scripting3?color=red will output 'crash' while any other value will output 'smooth-sailing'.

## Getting started

The config is using a variables.properties to configure:
```
scriptingBaseDir=(Absolute path of the directory where scripts are located)
```