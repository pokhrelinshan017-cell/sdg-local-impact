# NETWORK.md – KHOJ Website Network Analysis

**Project:** KHOJ – Education Consultancy Finder  
**Subject:** Web Technology – Assignment 1  
**Website:** https://pokhrelinshan017-cell.github.io/sdg-local-impact/  
**Testing Date:** 18 December 2026  
**Tools Used:** Opera Developer Tools and VS Code Terminal

## 1. Introduction

This report explains how the KHOJ website communicates with the server using HTTP/HTTPS, how the browser loads website files, and how DNS and browser caching work.

The observations were made on the live website hosted through GitHub Pages.

## 2. HTTP Requests and Status Codes

I opened my live KHOJ website and inspected its requests using Opera Developer Tools under the Network tab.

| Resource | Request Method | Observed Status Code |
|---|---|---|
| Main HTML Page | GET | 304 Not Modified |
| data.json | GET | 304 Not Modified |

**GET** is used to request resources from the server.

**304 Not Modified** means the resource has not changed, so the browser can reuse its previously cached copy.

The Network panel also showed successful responses for CSS and JavaScript files.

### Network Evidence

![Main Page Network Request](network-page.png)

![JSON Network Request](network-json.png)

![DNS Lookup](network-dns.png)

## 3. Response Headers

I observed the following response headers in Opera Developer Tools.

| Header | Observed Value | Meaning |
|---|---|---|
| Cache-Control | max-age=600 | Allows the response to be considered fresh for up to 600 seconds. |
| ETag | W/"6b2503c6-1312" | Identifies a version of the JSON resource for cache validation. |
| X-Cache | HIT | Indicates that a matching cached response was found in the delivery cache. |
| Via | 1.1 varnish | Shows that the response passed through a caching proxy. |

These headers help the browser and network infrastructure manage resource delivery and caching.

## 4. Browser Caching

During repeated loading, the main HTML page and data.json returned **304 Not Modified**.

The browser could reuse previously downloaded content rather than downloading the full files again.

The Network panel also showed CSS and JavaScript files being served from memory cache and data.json from disk cache during an earlier load.

Caching helps reduce unnecessary data transfer and can improve loading speed.

## 5. URL Anatomy

**Website URL:** https://pokhrelinshan017-cell.github.io/sdg-local-impact/

| Component | Value |
|---|---|
| Scheme | https |
| Host | pokhrelinshan017-cell.github.io |
| Path | /sdg-local-impact/ |

The **scheme** specifies the protocol used. HTTPS provides encrypted communication using TLS.

The **host** identifies the website's domain.

The **path** identifies the location of the project website.

## 6. DNS Lookup

I used the following command in the VS Code Terminal:

`nslookup pokhrelinshan017-cell.github.io`

**DNS Server:** 192.168.1.1

**IPv4 Addresses:**

- 185.199.110.153
- 185.199.108.153
- 185.199.109.153
- 185.199.111.153

**IPv6 Addresses:**

- 2606:50c0:8001::153
- 2606:50c0:8000::153
- 2606:50c0:8003::153
- 2606:50c0:8002::153

DNS converts a domain name into IP addresses so that a browser can connect to the correct server.

The DNS lookup returned a non-authoritative answer. Opera Developer Tools showed the remote address `185.199.111.153:443`, which matches one of the returned IPv4 addresses.

### DNS Evidence

![DNS Lookup](network-dns.png)

## 7. Static or Dynamic Website?

KHOJ is a **static website with client-side dynamic functionality**.

GitHub Pages hosts the HTML, CSS, JavaScript and JSON files without running a server-side application or database.

JavaScript dynamically displays consultancy cards and provides search, filtering, sorting, favourites and form functionality.

Favourites and records added through the form are saved locally in the user's browser using localStorage.

## 8. How the Website Loads

When I enter the KHOJ URL:

1. DNS resolves the website hostname to an IP address.
2. The browser establishes a secure HTTPS connection.
3. The browser requests and receives the HTML page.
4. The browser loads the CSS and JavaScript files.
5. JavaScript uses fetch() to request data.json.
6. The consultancy records are displayed as cards.
7. The user can search, filter, sort and interact with the displayed records.

## 9. Conclusion

Through this analysis, I learned how HTTPS requests, HTTP status codes, response headers, browser caching and DNS work together.

I also observed how JavaScript fetches JSON data and displays it dynamically on my GitHub Pages website.