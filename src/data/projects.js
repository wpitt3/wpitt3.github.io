// `path` is an in-site route; `href` is an external link.
// `github` is the repo shown in the header of that project's page.
export const projects = [
  {
    path: '/board-game',
    title: 'Board Game Bot',
    pageTitle: 'Using Neural Nets and MCST to play board games',
    github: 'https://github.com/wpitt3/connect4',
    summary:
      'I used Python Golang and TensorFlow to train bots to play board games, such as connect 4 and Azul, with reinforcement learning based around Neural Networks and a Monte Carlo Search Tree',
  },
  {
    path: '/ner',
    title: 'Proper Name/Noun extraction',
    pageTitle: 'Named Entity Recognition',
    github: 'https://github.com/wpitt3/nlp',
    summary:
      'I used spaCy and knowledge bases to analyse books to find characters and places. I then used the context of the labeled data to find and label further examples within the text.',
  },
  {
    path: '/hangman',
    title: 'Impossible Hangman',
    pageTitle: 'Impossible Hangman',
    github: 'https://github.com/wpitt3/hangman',
    summary:
      'I used minimax tree search to make a hangman game which altered the word the player was guessing ensuring that they took as many guesses as possible',
  },
  {
    href: 'https://github.com/wpitt3/football-league-positions',
    title: 'Football League Position Analysis',
    summary:
      'I developed software which analysed data on current table state and upcoming football fixtures to calculate and visualise the furthest a team could move within X weeks',
  },
]
