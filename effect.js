    $('.balloons h2').fadeIn(3000);
    $(this).fadeOut('slow').delay(3000).promise().done(function(){
      $('#story').fadeIn('slow');
    });
  });

  // The birthday message now advances one paragraph at a time.
  // The pause button stops the reading timer while a paragraph is visible.
  var storyParagraphs = $();
  var storyIndex = 0;
  var storyTimer = null;
  var storyDeadline = 0;
  var storyRemaining = 1800;
  var storyPaused = false;
  var storyActive = false;
  var storyHoldDuration = 1800;

  function scheduleStoryAdvance() {
    if (!storyActive || storyPaused || storyTimer !== null) return;

    storyDeadline = Date.now() + storyRemaining;
    storyTimer = setTimeout(function () {
      storyTimer = null;
      $('#story_pause').prop('disabled', true);

      storyParagraphs.eq(storyIndex).fadeOut('slow', function () {
        storyIndex += 1;
        storyRemaining = storyHoldDuration;

        if (storyIndex >= storyParagraphs.length) {
          storyActive = false;
          $('#story_pause').fadeOut('fast');
          $('.cake').fadeIn('fast');
          return;
        }

        showStoryParagraph(storyIndex);
      });
    }, storyRemaining);
  }

  function showStoryParagraph(index) {
    if (!storyActive || storyPaused) return;

    storyParagraphs.eq(index).fadeIn('slow', function () {
      if (!storyActive) return;
      $('#story_pause').prop('disabled', false);
      scheduleStoryAdvance();
    });
  }

  $('#story_pause').click(function () {
    if (!storyActive) return;

    if (!storyPaused) {
      storyPaused = true;
      if (storyTimer !== null) {
        clearTimeout(storyTimer);
        storyTimer = null;
        storyRemaining = Math.max(0, storyDeadline - Date.now());
      }
      $(this).text('Weiter').attr('aria-pressed', 'true');
    } else {
      storyPaused = false;
      $(this).text('Pause').attr('aria-pressed', 'false');
      scheduleStoryAdvance();
    }
  });

  $('#story').click(function () {
    $(this).fadeOut('slow');
    $('.cake').fadeOut('fast').promise().done(function () {
      $('.message').fadeIn('slow');

      storyParagraphs = $('.message p');
      storyIndex = 0;
      storyRemaining = storyHoldDuration;
      storyPaused = false;
      storyActive = true;

      storyParagraphs.hide();
      $('#story_pause')
        .text('Pause')
        .attr('aria-pressed', 'false')
        .prop('disabled', true)
        .fadeIn('fast');

      showStoryParagraph(storyIndex);
    });
  });
});

