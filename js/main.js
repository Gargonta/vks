jQuery(document).ready(function($) {
  $('.upload-item input[type="file"]').on('change', function(e) {
    var $input = $(this);
    var $label = $input.closest('.upload-item');
    var file = this.files[0];
    if (!file) {
      $label.removeClass('up');
      return;
    }

    $label.addClass('up');
    var $span = $label.find('span');
    if ($span.length) {
      $span.text(fileName);
    }
  });
  $('form').on('reset', function() {
    $('.upload-item').removeClass('up');
    $('.upload-item input[type="file"]').val('');
    $('.upload-item span').text('');
  });
});