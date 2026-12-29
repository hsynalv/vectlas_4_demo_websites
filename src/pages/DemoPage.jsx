import { MobileContact } from "../components/showcase/TrustDetails.jsx";
import { Navigate, useParams } from "react-router-dom";
import { Liva, Nova, Arven, Atlas } from "../demos/ShowcaseDemos.jsx";
import { Mola, Deniz } from "../demos/CharacterDemos.jsx";
import { FormDental, Monogram } from "../demos/SignatureDemos.jsx";
import { Kadran, Pati } from "../demos/LocalDemos.jsx";
const demos = {
  "dental-signature": FormDental,
  "lawyer-signature": Monogram,
  "dental-boutique": Mola,
  "lawyer-personal": Deniz,
  "dental-light": Liva,
  "dental-dark": Nova,
  "lawyer-classic": Arven,
  "lawyer-modern": Atlas,
  "barber-kadran": Kadran,
  "pet-pati": Pati,
};
export default function DemoPage() {
  const { templateId } = useParams();
  const Demo = demos[templateId];
  return Demo ? (
    <div className="demo-with-contact">
      <Demo key={templateId} />
      <MobileContact key={`contact-${templateId}`} templateId={templateId} />
    </div>
  ) : (
    <Navigate to="/" replace />
  );
}
