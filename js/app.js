
/* =========================================
   ONLYSMITH
   APP.JS — MAIN WEBSITE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. AGE VERIFICATION INTERFACE
    ===================================== */

    const ageOverlay = document.getElementById("age-overlay");
    const ageConfirm = document.getElementById("age-confirm");
    const ageExit = document.getElementById("age-exit");

    // Check whether visitor already confirmed in this tab
    const ageVerified = sessionStorage.getItem("onlysmith_age_verified");

    if (ageVerified === "true") {
        ageOverlay.style.display = "none";
    }

    // Confirm age
    ageConfirm.addEventListener("click", function () {

        sessionStorage.setItem("onlysmith_age_verified", "true");

        ageOverlay.style.display = "none";

    });

    // Exit website
    ageExit.addEventListener("click", function () {

        ageOverlay.innerHTML = `
            <div class="age-box">
                <h2>Access Restricted</h2>
                <p>
                    You must be at least 18 years old
                    to access this platform.
                </p>
                <button onclick="window.location.href='about:blank'">
                    Leave Website
                </button>
            </div>
        `;

    });


    /* =====================================
       2. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");

    menuToggle.addEventListener("click", function () {

        mobileNav.classList.toggle("show");

        if (mobileNav.classList.contains("show")) {
            menuToggle.innerHTML = "✕";
        } else {
            menuToggle.innerHTML = "☰";
        }

    });

    // Close menu after selecting a link
    const mobileLinks = mobileNav.querySelectorAll("a");

    mobileLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mobileNav.classList.remove("show");
            menuToggle.innerHTML = "☰";

        });

    });


    /* =====================================
       3. FOLLOW BUTTON
    ===================================== */

    const followBtn = document.getElementById("follow-btn");
    const followersCount = document.getElementById("followers-count");

    let isFollowing = false;

    let followerNumber = Number(followersCount.textContent) || 0;

    followBtn.addEventListener("click", function () {

        isFollowing = !isFollowing;

        if (isFollowing) {

            followerNumber++;

            followBtn.innerHTML = "✓ Following";

            followBtn.style.background = "#252a35";

        } else {

            followerNumber--;

            followBtn.innerHTML = "♡ Follow";

            followBtn.style.background = "#268cff";

        }

        followersCount.textContent = followerNumber;

    });


    /* =====================================
       4. SHARE PROFILE
    ===================================== */

    const shareBtn = document.getElementById("share-btn");

    shareBtn.addEventListener("click", async function () {

        const shareData = {

            title: "ONLYSMITH",

            text: "Visit ONLYSMITH's official creator profile.",

            url: window.location.href

        };

        try {

            if (navigator.share) {

                await navigator.share(shareData);

            } else {

                await navigator.clipboard.writeText(
                    window.location.href
                );

                shareBtn.innerHTML = "✓ Link Copied";

                setTimeout(function () {

                    shareBtn.innerHTML = "↗ Share";

                }, 2000);

            }

        } catch (error) {

            console.log("Share cancelled or unavailable.");

        }

    });


    /* =====================================
       5. BIOGRAPHY SHOW MORE / LESS
    ===================================== */

    const creatorBio = document.getElementById("creator-bio");
    const readMoreBtn = document.getElementById("read-more");

    const fullBio = creatorBio.textContent.trim();

    const maxLength = 130;

    let bioExpanded = false;

    if (fullBio.length <= maxLength) {

        readMoreBtn.style.display = "none";

    } else {

        creatorBio.textContent =
            fullBio.substring(0, maxLength) + "...";

    }

    readMoreBtn.addEventListener("click", function () {

        bioExpanded = !bioExpanded;

        if (bioExpanded) {

            creatorBio.textContent = fullBio;

            readMoreBtn.innerHTML = "Show less";

        } else {

            creatorBio.textContent =
                fullBio.substring(0, maxLength) + "...";

            readMoreBtn.innerHTML = "Show more";

        }

    });


    /* =====================================
       6. PROFILE PAGE VIEW
    ===================================== */

    const profileViews = document.getElementById("profile-views");

    if (profileViews) {

        const storedViews =
            Number(sessionStorage.getItem("onlysmith_profile_views")) || 0;

        const newViews = storedViews + 1;

        sessionStorage.setItem(
            "onlysmith_profile_views",
            newViews
        );

        profileViews.textContent = newViews;

    }


    /* =====================================
       7. INITIALIZATION
    ===================================== */

    console.log("ONLYSMITH website initialized successfully.");

});

