import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Rend your flesh, dealing 1d4 points of damage with one of your natural weapons or a knife."} basicBenefit={"Gain a +3 profane bonus to AC against attacks from animals or vermin."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/bloodbath› 2/day",boon2:"‹spell/fear› 2/day",boon3:"‹spell/blade barrier› 2/day"}}} type="sahkil_tormentor" />;
};

export default Info;
