/* ========================================
   accordion button 
======================================== */
const acc = document.querySelectorAll(".accord-btn");

acc.forEach((item) => {

    const button = item.querySelector(".accordion");

    button.addEventListener("click", function() {

        // Get the panel immediately after accord-btn
        const panel = item.nextElementSibling;

        // Check whether the selected panel is already open
        const isExpanded = this.getAttribute("aria-expanded") === "true";

        // Close all panels and reset their buttons
        acc.forEach((otherItem) => {

            const otherButton = otherItem.querySelector(".accordion");

            otherButton.classList.remove("active");

            otherButton.setAttribute("aria-expanded", "false");

            otherItem.nextElementSibling.style.display = "none";

        });

        // Open the selected panel if it was previously closed
        if (!isExpanded) {

            this.classList.add("active");

            this.setAttribute("aria-expanded", "true");

            panel.style.display = "block";

        }

    });

});


 /* ========================================
skick bar
======================================== */
const $approachSlider = $(".slick-bar-container");

if ($approachSlider.length && typeof $.fn.slick === "function" && !$approachSlider.hasClass("slick-initialized")) {
    // Slick needs more slides than slidesToShow to center a looping slider.
    const $slides = $approachSlider.children(".slick-bar");
    $approachSlider.append($slides.clone());

    function updateApproachSlideRoles(event, slick, currentSlide) {
        const currentIndex = typeof currentSlide === "number" ? currentSlide : slick.currentSlide;
        const slideCount = slick.slideCount;
        const stepCount = $slides.length;
        const currentStep = (currentIndex % stepCount) + 1;
        const $dots = $approachSlider.closest(".our-approach-container")
            .find(".approach-slider-dots button");

        slick.$slideTrack.children(".slick-slide").each(function () {
            const $slide = $(this);
            const slideIndex = Number($slide.attr("data-slick-index"));
            const logicalIndex = ((slideIndex % slideCount) + slideCount) % slideCount;

            $slide.removeClass("is-prev is-current is-next");

            if (logicalIndex === currentIndex) {
                $slide.addClass("is-current");
            } else if (logicalIndex === (currentIndex + slideCount - 1) % slideCount) {
                $slide.addClass("is-prev");
            } else if (logicalIndex === (currentIndex + 1) % slideCount) {
                $slide.addClass("is-next");
            }
        });

        $approachSlider.closest(".our-approach-container").find(".oa-r-date")
            .text(String(currentStep).padStart(2, "0") + " / " + String(stepCount).padStart(2, "0"));
        $dots
            .removeClass("is-active")
            .attr("aria-pressed", "false")
            .eq(currentStep - 1)
            .addClass("is-active")
            .attr("aria-pressed", "true");
    }

    function updateApproachSliderSizing() {
        const sliderWidth = $approachSlider.width();
        const cardWidth = Math.min(650, sliderWidth * 0.68);
        const cardHeight = 217;
        const sideCardWidth = cardWidth * 413 / 650;
        const frame = $approachSlider.closest(".approach-slider-frame")[0];
        const centerPadding = window.innerWidth >= 769
            ? Math.max(0, (sliderWidth - cardWidth - 40) / 2)
            : 0;

        frame.style.setProperty("--approach-card-width", cardWidth + "px");
        frame.style.setProperty("--approach-card-height", cardHeight + "px");
        frame.style.setProperty("--approach-side-card-width", sideCardWidth + "px");

        return centerPadding + "px";
    }

    const initialCenterPadding = updateApproachSliderSizing();

    $approachSlider.closest(".our-approach-container")
        .find(".approach-slider-dots button")
        .on("click", function () {
            $approachSlider.slick("slickGoTo", Number($(this).attr("data-slide")));
        });

    $approachSlider
        .on("init", updateApproachSlideRoles)
        .on("afterChange", updateApproachSlideRoles)
        .slick({
            centerMode: true,
            centerPadding: initialCenterPadding,
            slidesToShow: 1,
            slidesToScroll: 1,
            prevArrow: '<button type="button" class="slick-prev" aria-label="Previous slide"><img src="./assets/images/left_arrow_icon.png" alt=""></button>',
            nextArrow: '<button type="button" class="slick-next" aria-label="Next slide"><img src="./assets/images/right_arrow_icon.png" alt=""></button>',
            appendArrows: $approachSlider.closest(".our-approach-container")
                .find(".approach-slider-arrows"),
            responsive: [
                {
                    breakpoint: 769,
                    settings: {
                        centerPadding: "0px",
                        slidesToShow: 1
                    }
                }
            ]
        });

    let approachResizeTimer;
    $(window).on("resize.approachSlider", function () {
        window.clearTimeout(approachResizeTimer);
        approachResizeTimer = window.setTimeout(function () {
            const centerPadding = updateApproachSliderSizing();
            $approachSlider.slick("slickSetOption", "centerPadding", centerPadding, false);
            $approachSlider.slick("setPosition");
        }, 60);
    });
}
