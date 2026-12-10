import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Meditate on the hunting habits of a dangerous animal."} basicBenefit={"The duration of your conjuration spells and spell-like abilities increases by 2 rounds."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/touch of idiocy› 2/day",icons1:["magic"],boon2:"‹feat/extended› ‹spell/sands of time› 2/day",icons2:["magic"],boon3:"‹spell/summon monster VI› 2/day",icons3:["magic"]}}} type="sahkil_tormentor" />;
};

export default Info;
