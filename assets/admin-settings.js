// Logo uploader for Settings page
jQuery(document).ready(function($) {
    var frame;
    $('#mqrg_upload_logo_btn').on('click', function(e) {
        e.preventDefault();
        if (frame) { frame.open(); return; }
        frame = wp.media({
            title: 'Select Logo for QR Code',
            button: { text: 'Use this Logo' },
            multiple: false
        });
        frame.on('select', function() {
            var attachment = frame.state().get('selection').first().toJSON();
            $('#mqrg_logo_attachment_id').val(attachment.id);
            $('#mqrg_logo_preview img').attr('src', attachment.sizes.thumbnail ? attachment.sizes.thumbnail.url : attachment.url);
            $('#mqrg_logo_preview').show();
            $('#mqrg_remove_logo_btn').show();
        });
        frame.open();
    });
    $('#mqrg_remove_logo_btn').on('click', function(e) {
        e.preventDefault();
        $('#mqrg_logo_attachment_id').val('0');
        $('#mqrg_logo_preview').hide();
        $(this).hide();
    });
});
