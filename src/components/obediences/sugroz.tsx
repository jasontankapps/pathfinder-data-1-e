import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={121} basicObedience={"Sing your name or events from your life for an hour."} basicBenefit={"Gain a +4 profane bonus on saving throws to resist sonic effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/sculpt sound› 1/day",boon2:"‹spell/ethereal jaunt› 1/day",boon3:"‹spell/power word kill› 1/day"}}} type="kyton_demagogue" />;
};

export default Info;
