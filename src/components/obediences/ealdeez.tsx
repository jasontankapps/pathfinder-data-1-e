import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Meticulously plot the brutal murder of an enemy."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects involving or originating from animals."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/bull's strength› 2/day",icons1:["magic"],boon2:"‹spell/confusion› 2/day",icons2:["magic"],boon3:"‹spell/beast shape IV› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;
