document.querySelectorAll('.toggle-form').forEach(toggleLink => {
  toggleLink.addEventListener('click', function() {
    const targetFormId = this.getAttribute('data-target');

    document.querySelectorAll('.login-forms .form').forEach(form => {
      form.classList.remove('active');
    });

    const targetForm = document.getElementById(targetFormId);
    if (targetForm) {
      targetForm.classList.add('active');
    }
  });
});
