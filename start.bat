@echo off
title Aarav Patel — Portfolio Local Server
echo Starting portfolio at http://127.0.0.1:8080 ...
start "" "http://127.0.0.1:8080"
node "%~dp0serve.js"
