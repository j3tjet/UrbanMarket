
import Navbar from "../components/navigation/Navbar"

export default function Template({children}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
