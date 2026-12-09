$(document).ready(function(){

    $(".page2").hide();

    $(".play_button").click(function(){
      $(".page1").hide();
      $(".page2").show();
      $('.quiz_background').addClass('page-2');
      // $('.quiz_background').css('background-image','url("../assets/images/move_better/4q/orange_floor.png")');
    });

    //initialize the quiz options
    var answersLeft = [];
    $('.quiz_game').find('.q4_option').each( function(i) {

      var $this = $(this); 
      var answerValue = $this.data('target');
      var $target = $('.quiz_answer .target[data-accept="'+answerValue+'"]');
      var labelText = $this.html();
      $this.draggable( {
        revert: "invalid",
        containment: ".quiz_game"
      });
    
      if ( $target.length > 0 ) {
      $target.droppable( {
          accept: '.q4_option[data-target="'+answerValue+'"]',
          drop: function( event, ui ) {
            $this.draggable('destroy');
            $target.droppable('destroy');
            $target.html(labelText);
            $(this).append(ui.draggable.css('position','relative'));
            $(this).addClass("adjustment_"+answerValue);
            answersLeft.splice( answersLeft.indexOf( answerValue ), 1 );
          }
      });
      answersLeft.push(answerValue);
      } else { }

    });

  });