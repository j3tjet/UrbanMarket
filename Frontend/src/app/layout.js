
import SearchBar from "./components/SearchBar";
import Navbar from "./components/navigation/Navbar"


export default function RootLayout({children}) {
  return (
    <html lang="en">
      <body>
        <SearchBar />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
