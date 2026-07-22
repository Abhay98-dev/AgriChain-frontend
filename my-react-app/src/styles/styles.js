export const styles = {
  app: {
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
    width: '100vw',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'Inter, system-ui, sans-serif'
  },

  header: {
    backgroundColor: 'white',
    padding: '1rem 5%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #e2e8f0'
  },

  mainContainer: {
    flex: 1,
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '2rem 5%'
  },

  centeredView: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },

  card: {
    backgroundColor: 'white',
    borderRadius: '1.5rem',
    padding: '2.5rem',
    border: '1px solid #e2e8f0',
    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem'
  },

  input: {
    width: '100%',
    padding: '1rem',
    borderRadius: '0.6rem',
    border: '1px solid #cbd5e1',
    backgroundColor: '#f8fafc',
    marginTop: '0.5rem'
  },

  btnPrimary: {
    backgroundColor: '#166534',
    color: 'white',
    border: 'none',
    padding: '1.2rem',
    borderRadius: '0.6rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    width: '100%'
  },

  btnSecondary: {
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '1.2rem',
    borderRadius: '0.6rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    width: '100%'
  }
};