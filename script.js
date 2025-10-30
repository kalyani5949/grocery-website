
  const bellIcon = document.getElementById('bell-icon');
  const popup = document.getElementById('notificationPopup');

  bellIcon.addEventListener('click', () => {
    popup.style.display = popup.style.display === 'block' ? 'none' : 'block';
  });

  document.addEventListener('click', (event) => {
    if (!bellIcon.contains(event.target) && !popup.contains(event.target)) {
      popup.style.display = 'none';
    }
  });

  

  const userIcon = document.getElementById('userIcon');
  const userMenu = document.getElementById('userMenu');

  userIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    userMenu.style.display =
      userMenu.style.display === 'block' ? 'none' : 'block';
  });

  document.addEventListener('click', (event) => {
    if (!userMenu.contains(event.target) && !userIcon.contains(event.target)) {
      userMenu.style.display = 'none';
    }
  });

