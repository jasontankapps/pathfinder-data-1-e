import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Inscribe a heinous nightmare you have had, and leave the note in a public place for another to find."} basicBenefit={"Gain a +4 profane bonus on saving throws against phantasms."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/misdirection› 2/day",icons1:["magic"],boon2:"‹spell/confusion› 2/day",icons2:["magic"],boon3:"‹spell/veil› 2/day",icons3:["magic"]}}} type="malebranche" />;
};

export default Info;
