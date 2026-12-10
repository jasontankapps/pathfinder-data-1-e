import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Behead a serpent and offer its head to the rising sun. If no serpent is available, you must undertake a ritual that symbolizes severing your own head with a silver knife (this deals 1 point of damage)."} basicBenefit={"Gain a +4 profane bonus on saving throws against blindness and vision-based effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/create food and water› 1/day",icons1:["magic"],boon2:"‹spell/plundered power› 1/day",icons2:["magic"],boon3:"‹spell/power word kill› 1/day",icons3:["magic"]}}} type="asura_rana" />;
};

export default Info;
