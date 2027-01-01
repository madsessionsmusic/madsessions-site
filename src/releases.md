---
layout: default
title: MAD Sessions Releases
---

<div class="bg-yellow dark:bg-black py-24 sm:py-32 dark:bg-gray-900">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl dark:text-white">Latest Releases</h2>
    </div>
    <div class="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
      <% collections.posts.each do |post| %>
        <% next unless post.data.release %>
        <article class="flex flex-col items-start justify-between">
          <div class="relative w-full">
            <a href="<%= post.relative_url %>">
              <span class="sr-only"><%= post.data.title %></span>
              <img src='<%= relative_url "images/#{post.data.image}" %>' alt="" class="aspect-square w-full bg-gray-100 dark:bg-gray-800">
            </a>
          </div>
          <div class="flex max-w-xl grow flex-col justify-between">
            <div class="group relative grow">
              <h3 class="mt-3 text-lg/6 font-semibold text-gray-900 group-hover:text-gray-600 dark:text-white dark:group-hover:text-gray-300">
                <a href="<%= post.relative_url %>">
                  <span class="absolute inset-0"></span>
                  <%= post.data.title %>
                </a>
              </h3>
            </div>
          </div>
        </article>
      <% end %>
    </div>
  </div>
</div>
