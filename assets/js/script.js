/**
 * Sea Gull Shipping - Main JavaScript File
 * Handles all interactive functionality
 *
 * Copyright (c) 2026
 * License: MIT (see LICENSE)
 * Originally created by Mohammed Sabry (credit required)
 */

(function () {
  "use strict";

  /**
   * DOM Ready Handler
   */
  document.addEventListener("DOMContentLoaded", function () {
    initNavbarScroll();
    initCurrentYear();
    initSmoothScroll();
  });

  /**
   * Navbar Scroll Effect
   * Adds/removes 'scrolled' class based on scroll position
   */
  function initNavbarScroll() {
    var navbar = document.getElementById("main-nav");

    if (!navbar) return;

    function handleScroll() {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();
  }

  /**
   * Set Current Year in Footer
   */
  function initCurrentYear() {
    var yearElement = document.getElementById("currentYear");

    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }

  /**
   * Smooth Scroll for Anchor Links
   */
  function initSmoothScroll() {
    var anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        var targetId = this.getAttribute("href");

        if (targetId === "#") return;

        var targetElement = document.querySelector(targetId);

        if (targetElement) {
          e.preventDefault();

          var navbarHeight = document.getElementById("main-nav").offsetHeight;
          var targetPosition =
            targetElement.getBoundingClientRect().top +
            window.pageYOffset -
            navbarHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      });
    });
  }
})();
