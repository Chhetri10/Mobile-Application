$(document).ready(function(){
  $("button").click(function(){
    var div = $("div");

    // Step 1: Slide to right
    div.animate({ left: '500px' }, "slow")

    // Step 2: Increase height
    .animate({ height: '200px' }, "slow")

    // Step 3: Increase width
    .animate({ width: '200px' }, "slow")

    // Step 4: Change color and reduce opacity
    .queue(function(next){
      div.css("background", "red");
      div.animate({ opacity: 0.5 }, "slow");
      next();
    })

    // Step 5: Back to original height
    .animate({ height: '100px' }, "slow")

    // Step 6: Back to original width
    .animate({ width: '100px' }, "slow")

    // Step 7: Restore opacity and color
    .queue(function(next){
      div.animate({ opacity: 1 }, "slow");
      div.css("background", "blue");
      next();
    })

    // Step 8: Return to original position
    .animate({ left: '50px' }, "slow");
  });
});
