import Header from '../Header'

export default function HeaderExample() {
  const handleContact = () => {
    console.log('Contact clicked - would open contact modal or scroll to contact section')
  }

  const handleDownloadCV = () => {
    console.log('Download CV clicked - would trigger PDF download')
  }

  return (
    <Header 
      onContactClick={handleContact}
      onDownloadCV={handleDownloadCV}
    />
  )
}