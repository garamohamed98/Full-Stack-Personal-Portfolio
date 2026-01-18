import Button from "../ui/Button";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";

const PartialContactForm = (): React.ReactElement => {
  return (
    <form className="flex flex-col gap-4">
      <Input type="text" placeholder="Votre nom" className="w-full" />
      <Textarea placeholder="Votre message" className="w-full"></Textarea>
      <Button type="submit">Envoyer</Button>
    </form>
  );
};

export default PartialContactForm;
