const userContainer = document.querySelector('.card-container');

const fetchUsers = async () => {
  try {
    const response = await fetch('https://api.github.com/users');
    const users = await response.json();
    users.forEach((user) => createUserCard(user));
  } catch (error) {
    console.error('Error fetching users:', error);
  }
};

const createUserCard = (user) => {
  const card = document.createElement('div');
  card.classList.add('user-card');

  const avatar = document.createElement('img');
  avatar.src = user.avatar_url;
  card.appendChild(avatar);

  const name = document.createElement('h3');
  name.textContent = user.login;
  card.appendChild(name);

  const bio = document.createElement('p');
  bio.textContent = user.bio || 'No bio provided.'; // Handle missing bio
  card.appendChild(bio);

  userContainer.appendChild(card);
};

fetchUsers();