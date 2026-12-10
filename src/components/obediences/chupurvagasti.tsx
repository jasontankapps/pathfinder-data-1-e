import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Meditate while wearing a veil soaked in acrid, toxic chemicals that induce minor rashes."} basicBenefit={"Gain a +4 profane bonus on saving throws against poison effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/displacement› 1/day",icons1:["magic"],boon2:"‹feat/quickened› ‹spell/stinking cloud› 1/day",icons2:["magic"],boon3:"quickened ‹spell/cloudkill› 1/day",icons3:["magic"]}}} type="asura_rana" />;
};

export default Info;
