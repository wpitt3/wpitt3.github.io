// `path` is an in-site route; `href` is an external link.
// `github` is the repo shown in the header of that project's page.
export const projects = [
  {
    path: '/thesis',
    title: 'MSc Thesis',
    pageTitle: 'MSc Thesis',
    subtitle: 'Using Self-Supervised learning to improve robustness of Keypoint based Sign Language Recognition',
    github: 'https://github.com/wpitt3/SLT_xe25973',
    summary: 'Redesigned a skeleton-based attention model for a sign language to text based translation, to improve robustness to video based artifacts present in data. Used linear probe on intermediate layers as a low-cost method to measure model encoder performance.',
  },
  {
    path: '/ner',
    title: 'Theme Detection and Coreference Resolution',
    github: 'https://github.com/wpitt3/nlp',
    summary:
        'Used pretrained transformers to tag and embed sentences from novels. Used masking, dimension reduction, and clustering to identify themes within the text. Used NER and Coreference Resolution to identify, deduplicate and attribute events to entities within the text and validated these against online knowledge bases.',
  },
  {
    path: '/football',
    href: 'https://github.com/wpitt3/football-league-positions',
    title: 'Football Team Strength Analysis',
    summary:
        'Developed a statistical engine using expected goals over multiple seasons to predict upcoming results with strong accuracy. Calculated and visualised possible team position based on upcoming fixtures.',
  },
  {
    path: '/board-game',
    title: 'Board Game Bot',
    subtitle: 'Using Neural Nets and MCST to play board games',
    github: 'https://github.com/wpitt3/connect4',
    summary:
      'Golang/Pytorch project to train bots to play board games, using policy and search Neural Networks to guide a Monte Carlo Search Tree',
  },
  {
    path: '/hangman',
    title: 'Impossible Hangman',
    github: 'https://github.com/wpitt3/hangman',
    summary:
      'Used tree search with lookahead to maximise remaining available words, based on player move, to ensure player will always lose at hangman game.',
  }
]
