$(document).ready(function () {

    // Check if carousel exists
    if ($("#myCarousel").length) {

        $("#myCarousel").on("slide.bs.carousel", function (e) {

            var $e = $(e.relatedTarget);
            var idx = $e.index();
            var itemsPerSlide = 4;   // change if needed (3 or 4 recommended)
            var totalItems = $(".carousel-item").length;

            if (idx >= totalItems - (itemsPerSlide - 1)) {

                var it = itemsPerSlide - (totalItems - idx);

                for (var i = 0; i < it; i++) {

                    if (e.direction === "left") {
                        $(".carousel-item")
                            .eq(i)
                            .appendTo(".carousel-inner");
                    } else {
                        $(".carousel-item")
                            .eq(0)
                            .appendTo($(this).find(".carousel-inner"));
                    }

                }
            }

        });
    }

});
