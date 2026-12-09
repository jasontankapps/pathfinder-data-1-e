import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Mock the beliefs of your companions or of any creatures you have recently encountered."} basicBenefit={"Gain a +4 profane bonus on saving throws against language-dependent effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/glibness› 1/day",boon2:"‹spell/blasphemy› 1/day",boon3:"‹spell/power word kill› 1/day"}}} type="infernal_duke" />;
};

export default Info;
