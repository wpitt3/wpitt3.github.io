// Edit these values to restyle the whole site.
// Every key is exposed as a CSS custom property, e.g. colors.heading -> --colors-heading
// (see src/theme/applyTheme.js), and styles.css only ever reads those variables.
const theme = {
  colors: {
    background: '#ffffff',
    text: '#777777',
    heading: '#4b4b4b',
    subhead: '#888888',
    caption: '#888888',
    headerSubtitle: '#666666',
    link: '#0000ee',
    linkVisited: '#265778',
    border: '#eeeeee',
    codeBackground: '#f0f0ff',
    imageShadow: '#eeeeee',
    forecastHeat: '#265778',
    forecastText: '#ffffff',
    zoneTop: '#e3f1e3',
    zoneTopAccent: '#3c8d3c',
    zoneBottom: '#f8e1e1',
    zoneBottomAccent: '#b84040',
  },
  fonts: {
    body: 'Helvetica, Arial, sans-serif',
    header: 'Raleway, "Helvetica Neue", Helvetica, Arial, sans-serif',
  },
  layout: {
    maxWidth: '1070px',
    smallImageWidth: '350px',
    wideImageWidth: '1200px',
    forecastWidth: '1150px',
  },
  text: {
    bodyWeight: '350',
    bodyLineHeight: '1.6',
    contentLineHeight: '1.8',
    letterSpacing: '0.01em',
    headerLetterSpacing: '0.05em',
    titleSize: '320%',
    titleSizeMobile: '300%',
    subtitleSize: '128%',
    subtitleSizeMobile: '125%',
    paragraphSize: '1.125em',
  },
}

export default theme
