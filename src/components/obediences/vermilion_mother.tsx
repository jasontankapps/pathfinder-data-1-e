import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Ingest a toxic plant or sow the seeds of a dangerous plant somewhere meant to be safe."} basicBenefit={"Gain a +4 profane bonus on Fortitude and Will saving throws against effects from plants or plant creatures."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/sickening entanglement› 2/day",icons1:["magic"],boon2:"‹spell/curse terrain› 2/day",icons2:["magic"],boon3:"‹spell/green caress› 2/day",icons3:["magic"]}}} type="sahkil_tormentor" />;
};

export default Info;
