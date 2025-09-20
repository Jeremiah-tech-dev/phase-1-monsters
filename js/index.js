fetch('https://example.com/api/monsters')
  .then(response => response.json())
  .then(data => displayMonsters(data))
  .catch(error => console.error('Error fetching monsters:', error));

  const displayMonsters = (monsters) => {
    const monsterList = document.createElement('ul');
    monsters.forEach(monster => {
      const listItem = document.createElement('li');
      listItem.textContent = `${monster.name} - ${monster.type}`;
      monsterList.appendChild(listItem);
    });
    document.body.appendChild(monsterList);
  };

  

