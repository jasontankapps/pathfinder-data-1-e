import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Bind yourself tightly with cords of woven hair and then lull yourself into anger-filled dreams for an hour."} basicBenefit={"Gain a +4 profane bonus on saving throws against paralysis and sleep effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/deep slumber› 1/day",boon2:"‹spell/night terrors› 1/day",boon3:"‹spell/dream voyage› 1/day"}}} type="asura_rana" />;
};

export default Info;
