import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Release a bat upon an unsuspecting living creature, and tell of the doom that's coming."} basicBenefit={"Gain a +4 profane bonus on saving throws against transmutation effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/deeper darkness› 1/day",icons1:["magic"],boon2:"‹spell/insanity› 1/day",icons2:["magic"],boon3:"‹spell/summon monster IX› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
