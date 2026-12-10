import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Ritualistically scrape painful scratches and welts along your limbs' joints."} basicBenefit={"Gain DR 2/slashing."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/keen edge› 1/day",icons1:["magic"],boon2:"‹feat/quickened› ‹spell/inflict serious wounds› 1/day",icons2:[],boon3:"‹spell/massacre› 1/day",icons3:["magic"]}}} type="asura_rana" />;
};

export default Info;
