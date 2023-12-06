
import Footer from "./components/soporte-cliente/footer";
import Navbar from "./components/navigation/Navbar"


export default function RootLayout({children}) {
  return (
    <html lang="en">
      <body>

        <Navbar />
        
        {children}
        
      </body>
      <Footer></Footer>
    </html>
  );
}
