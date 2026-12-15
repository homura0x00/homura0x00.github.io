---
layout: ../layouts/MarkdownPostLayout.astro
title: 'Clang配置'
pubDate: 2026-02-20
description: 'Clang++ 23 版本的配置'
author: 'homura'
tags: ["cpp", "clang", "Config"]
---

#### 草稿（不改全局clang）

> 以 MacOS 为例

1. `brew install llvm` && `brew install cmake ninja`
2. [忘了...]

n. 项目里的CMakeLists.txt配置
```cmake
cmake_minimum_required(VERSION 3.30)

set(CMAKE_CXX_COMPILER "/opt/homebrew/opt/llvm/bin/clang++")
set(CMAKE_EXPERIMENTAL_CXX_IMPORT_STD "f35a9ac6-8463-4d38-8eec-5d6008153e7d")
set(CMAKE_CXX_STDLIB_MODULES_JSON "/opt/homebrew/opt/llvm/lib/c++/libc++.modules.json" CACHE FILEPATH "" FORCE)

set(CMAKE_CXX_FLAGS "${CMAKE_CXX_FLAGS} -stdlib=libc++")
set(CMAKE_EXE_LINKER_FLAGS "${CMAKE_EXE_LINKER_FLAGS} -L/opt/homebrew/opt/llvm/lib/c++ -L/opt/homebrew/opt/llvm/lib/unwind -lunwind -Wl,-rpath,/opt/homebrew/opt/llvm/lib/c++")

project(Cpp23Lab CXX)

set(CMAKE_CXX_STANDARD 23)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_MODULE_STD 1)
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)

add_executable(main main.cpp)
```