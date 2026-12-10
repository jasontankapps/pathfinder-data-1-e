import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Tie a noose and leave it around the neck of any dead creature."} basicBenefit={"Gain a +4 profane bonus on saving throws against mind-affecting effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/blood biography› 1/day",icons1:["magic"],boon2:"‹spell/stone tell› 1/day",icons2:["magic"],boon3:"‹spell/mass suffocation› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
