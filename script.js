
$(document).ready(function () {

    // 1. Smooth scrolling for navigation links

    $('a[href^="#"]').on("click", function (event) {

        const target = $(this).attr("href");

        if ($(target).length) {

            event.preventDefault();

            $("html, body").animate({

                scrollTop: $(target).offset().top - 15

            }, 450);

        }

    });


    // 2. Hover effect for portfolio cards

    $(".feature-card, .project-card").hover(

        function () {

            $(this).css({

                "transform": "translateY(-5px)",

                "box-shadow": "0 12px 28px rgba(36,56,95,0.12)"

            });

        },

        function () {

            $(this).css({

                "transform": "translateY(0)",

                "box-shadow": "none"

            });

        }

    );


    // 3. Welcome message on clicking the main heading

    $(".hero h1").on("click", function () {

        alert("Welcome to Priyadarshini DL's Portfolio!");

    });


    // 4. Navigation hover effect

    $(".navbar nav a").hover(

        function () {

            $(this).css("transform", "translateY(-2px)");

        },

        function () {

            $(this).css("transform", "translateY(0)");

        }

    );

});
