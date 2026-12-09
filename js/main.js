// variables start
var _currentPagePrefix = "";
var _currentBetter;
var _currentAcc;
var _currentIframe;
var _currentpgGroup;
var _currentInd = 0;
var _currentpgTotal;
var _currentDotCollection;

// variables end

// functions start
function changeBetter(event) {
    const currentElement = event.target;
    const dataAttributeValue = currentElement.getAttribute('data-href');

    $('.accordion').removeClass('active');
    $('#'+dataAttributeValue).addClass('active');

    _currentBetter = $('#'+dataAttributeValue)[0];
    //_currentPagePrefix = $( ('#'+dataAttributeValue) );//.getAttribute('page_prefix');
    _currentAcc = _currentBetter.getElementsByClassName('accordion-collapse collapse show')[0];

    getActiveAccordion();
}

function findpageID() {
    var _pages = $(_currentpgGroup)[0].getElementsByClassName('page');

    for(const _page of _pages) {
        if($(_page)[0].getAttribute('data-index') == _currentInd) {
            pageload($(_page)[0].id);
            break;
        }
    }
}

function pageload(_id) {
    _currentInd = Number($('#'+_id)[0].getAttribute('data-index'));
    $(_currentIframe).attr('src', $('#'+_id)[0].getAttribute('data-html'));
    updateNavigation();
}

function updateNavigation() {
    var _navC = _currentAcc.getElementsByClassName('navigation-container')[0];
    var _prev = _navC.getElementsByClassName("prev_btn")[0];
    var _next = _navC.getElementsByClassName("next_btn")[0];

    if(_currentpgTotal <= 1){
        $(_navC).hide();
        return;
    } else {
        $(_navC).show();
    }

    var _dotList = _currentAcc.getElementsByClassName('dot');
    for(const _dot of _dotList) {
        $(_dot).removeClass('active');
    }

    for (var i = 0; i < _dotList.length; i++) {
        var obj = _dotList[i]
        $(obj).removeClass('active');
    }
    $(_dotList[_currentInd]).addClass('active');
    if(_currentInd == 0) {
        $(_prev).hide();
        $(_next).show();
    } else if((_currentInd+1) == _currentpgTotal) {
        $(_next).hide();
        $(_prev).show();
    } else {
        $(_prev).show();
        $(_next).show();
    }

    if(_currentpgTotal <= 1) {
        $(_next).hide();
    }
}

function getActiveAccordion() {
    _currentpgGroup = _currentAcc.getElementsByClassName('page-group')[0];
    _currentIframe = _currentAcc.getElementsByTagName('iframe')[0];
    const _navC = _currentAcc.getElementsByClassName('navigation-container')[0];
    
    if(_currentpgGroup !== undefined ) {
        _currentpgTotal = _currentpgGroup.getElementsByClassName('page').length;
        _currentDotCollection = _currentAcc.getElementsByClassName('dot');
    } else {
        _currentpgTotal = 0;
        _currentDotCollection = '';
    }
    
    if(_currentIframe !== undefined) {
        if(_currentIframe.getAttribute('src') == "") {
            pageload($(_currentpgGroup.getElementsByClassName('page')[0])[0].id);
        }
    }
    
    var _acitems = _currentBetter.getElementsByClassName('accordion-item');
    for(const _ai of _acitems) {
        $(_ai).removeClass('active');
    }
    $(_currentAcc).closest('.accordion-item').addClass('active');
}
//functions end

//Document ready
$(function() {
    //variables
    const radioButtons = document.querySelectorAll('input[name="better-input"]');
    const accs = document.getElementsByClassName("accordion-collapse");

    $('.better-header').hide();
    $('.sport-content').hide();
    $('.intro_content').show();

    $('.start_click').click( function(event) {
        $('.better-header').show();
        $('.sport-content').show();
        $('.intro_content').hide();
    });

    _currentBetter = $('#moveaccordion')[0];
    _currentAcc = _currentBetter.getElementsByClassName("accordion-collapse collapse show")[0];
    getActiveAccordion();
    
    //event start
    for(const radioButton of radioButtons) {
        radioButton.addEventListener('change', changeBetter);
    }
    
    for(const acc of accs) {
        const _pgGroup = $(acc)[0].getElementsByClassName('page-group')[0];
        const _dotHolder = $(acc)[0].getElementsByClassName('dot_holder')[0];
        acc.addEventListener("show.bs.collapse", function (event) {
            _currentAcc = $(event.target)[0];
            getActiveAccordion();
            document.querySelector('.accordion.active').scrollIntoView({
                behavior: 'smooth'
           });
        });
        acc.addEventListener("hide.bs.collapse", function (event) {
            var _tar = $(event.target)[0]
            $(_tar).closest('.accordion-item').removeClass('active');
            // var _acitems = _currentBetter.getElementsByClassName('accordion-item');
            // for(const _ai of _acitems) {
            //     $(_ai).removeClass('active');
            // }
        });
    }

    $('.dot').click( function(event) {
        pageload($(event.target)[0].getAttribute('data-id'));
    });

    $('.next_btn').click( function(event) {
        _currentInd = _currentInd + 1;
        findpageID();
    });

    $('.prev_btn').click( function(event) {
        _currentInd = _currentInd - 1;
        findpageID();
    });

    $('iframe').on('load', function() {
        
    });
    //event end
});