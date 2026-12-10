import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Write propaganda that insidiously promotes Titivilus and his deeds."} basicBenefit={"Gain a +4 profane bonus on saving throws against mind-affecting effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/illusory script› 1/day",icons1:["magic"],boon2:"‹spell/dictum› 1/day",icons2:["magic"],boon3:"‹spell/imprisonment› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
