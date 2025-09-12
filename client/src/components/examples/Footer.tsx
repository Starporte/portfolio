import Footer from '../Footer'

export default function FooterExample() {
  const contactInfo = {
    email: "Christian_said@outlook.fr",
    phone: "+33 6 65 49 49 74", 
    location: "75014 Paris, France",
    linkedinUrl: "https://www.linkedin.com/in/christian-said-973b28211/",
    githubUrl: "https://github.com/christian-said" // Example GitHub URL
  }

  return <Footer contactInfo={contactInfo} />
}