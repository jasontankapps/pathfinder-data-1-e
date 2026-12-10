import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={121} basicObedience={"Study the interior of a freshly severed limb."} basicBenefit={"You are immune to ‹rule/bleed› effects that deal 6 damage or less."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/keen edge› 1/day",icons1:["magic"],boon2:"‹spell/vision› 1/day",icons2:["magic"],boon3:"‹spell/foresight› 1/day",icons3:["magic"]}}} type="kyton_demagogue" />;
};

export default Info;
