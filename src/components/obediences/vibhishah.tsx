import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Toss a cat's whisker into a pile of leaves or a bale of hay and search for it meticulously."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects that cause the confused condition."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/cat's grace› 2/day",boon2:"‹spell/locate creature› 2/day",boon3:"‹spell/find the path› 2/day"}}} type="rakshasa_immortal" />;
};

export default Info;
