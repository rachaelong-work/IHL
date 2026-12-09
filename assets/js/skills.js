var _index=1;
var _total = 6


function updateScore() {
    var _correctAnswer = 0;
    var _wrongAnswer = 0;

    var _quizs = $('.quiz_'+_index)[0].getElementsByClassName('ip_container');
    var _totalAnswer = $('.quiz_'+_index)[0].getElementsByClassName('correct_answer').length;
    var _cl = '.quiz_'+_index + ' .cb_holder  .cb';
    $(_cl).each(function(){
        if($(this).prop('checked') == true) {
            if($(this).hasClass("correct_answer") == true) {
                _correctAnswer++;
            } else {
                _wrongAnswer++;
            }
        }
    });
    // var _valuetxt = $('.quiz_'+_index)[0].getElementsByClassName('value_txt');
    // if(_wrongAnswer == 0 && (_correctAnswer == _totalAnswer)) {
    //     $(_valuetxt).html('100%');//value_txt
    // } else if(_wrongAnswer == 0 && (_correctAnswer < _totalAnswer)) {
    //     var _sc = Math.round((_correctAnswer/_totalAnswer)*100);
    //     $(_valuetxt).html(_sc+'%');
    // } else {
    //     $(_valuetxt).html('0%');//value_txt
    // }
}

//Document ready
$(function() {
    $('.check_btn').hide();

    $('.nxt_btn').click( function(event) {
        _index = _index + 1;
        $('.quiz_wrapper').removeClass('active');
        $('.quiz_'+_index).addClass('active');
    });

    $('.prev_btn').click( function(event) {
        _index = _index - 1;
        $('.quiz_wrapper').removeClass('active');
        $('.quiz_'+_index).addClass('active');
    });

    $('.cb').change(function(event) {
        //updateScore();
        if($('.quiz_'+_index + ' .cb_holder').find('.cb:checked').length == 0) {
            $('.quiz_'+_index + ' .check_btn').hide();
        } else {
            $('.quiz_'+_index + ' .check_btn').show();
        }
    });

    $('.check_btn').click(function(event) {
        console.log(_index);
        $('#answerModal').modal('show');

        $('.answers').hide();
        $('.answer_' + _index ).show();
    });
});