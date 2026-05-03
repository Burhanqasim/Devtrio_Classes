'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">class_01 documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AppModule-06ca4f121cc5fe4f46fd519ca9391177febc2db3dc582f17e4604a0e85080cf5b770408adb697ae1ed297fdd24295ff8f959e5ccffcdd898c6d0228a0200c3db"' : 'data-bs-target="#xs-controllers-links-module-AppModule-06ca4f121cc5fe4f46fd519ca9391177febc2db3dc582f17e4604a0e85080cf5b770408adb697ae1ed297fdd24295ff8f959e5ccffcdd898c6d0228a0200c3db"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-06ca4f121cc5fe4f46fd519ca9391177febc2db3dc582f17e4604a0e85080cf5b770408adb697ae1ed297fdd24295ff8f959e5ccffcdd898c6d0228a0200c3db"' :
                                            'id="xs-controllers-links-module-AppModule-06ca4f121cc5fe4f46fd519ca9391177febc2db3dc582f17e4604a0e85080cf5b770408adb697ae1ed297fdd24295ff8f959e5ccffcdd898c6d0228a0200c3db"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-06ca4f121cc5fe4f46fd519ca9391177febc2db3dc582f17e4604a0e85080cf5b770408adb697ae1ed297fdd24295ff8f959e5ccffcdd898c6d0228a0200c3db"' : 'data-bs-target="#xs-injectables-links-module-AppModule-06ca4f121cc5fe4f46fd519ca9391177febc2db3dc582f17e4604a0e85080cf5b770408adb697ae1ed297fdd24295ff8f959e5ccffcdd898c6d0228a0200c3db"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-06ca4f121cc5fe4f46fd519ca9391177febc2db3dc582f17e4604a0e85080cf5b770408adb697ae1ed297fdd24295ff8f959e5ccffcdd898c6d0228a0200c3db"' :
                                        'id="xs-injectables-links-module-AppModule-06ca4f121cc5fe4f46fd519ca9391177febc2db3dc582f17e4604a0e85080cf5b770408adb697ae1ed297fdd24295ff8f959e5ccffcdd898c6d0228a0200c3db"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-bbff7ce7399d87476b8db29f684371eef5e78026701705c14388438501f65f33de3d3cfc5ec962f651991d34d6b1d0f50537072d1f9459dc60c0c33de73c33b7"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-bbff7ce7399d87476b8db29f684371eef5e78026701705c14388438501f65f33de3d3cfc5ec962f651991d34d6b1d0f50537072d1f9459dc60c0c33de73c33b7"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-bbff7ce7399d87476b8db29f684371eef5e78026701705c14388438501f65f33de3d3cfc5ec962f651991d34d6b1d0f50537072d1f9459dc60c0c33de73c33b7"' :
                                            'id="xs-controllers-links-module-AuthModule-bbff7ce7399d87476b8db29f684371eef5e78026701705c14388438501f65f33de3d3cfc5ec962f651991d34d6b1d0f50537072d1f9459dc60c0c33de73c33b7"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-bbff7ce7399d87476b8db29f684371eef5e78026701705c14388438501f65f33de3d3cfc5ec962f651991d34d6b1d0f50537072d1f9459dc60c0c33de73c33b7"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-bbff7ce7399d87476b8db29f684371eef5e78026701705c14388438501f65f33de3d3cfc5ec962f651991d34d6b1d0f50537072d1f9459dc60c0c33de73c33b7"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-bbff7ce7399d87476b8db29f684371eef5e78026701705c14388438501f65f33de3d3cfc5ec962f651991d34d6b1d0f50537072d1f9459dc60c0c33de73c33b7"' :
                                        'id="xs-injectables-links-module-AuthModule-bbff7ce7399d87476b8db29f684371eef5e78026701705c14388438501f65f33de3d3cfc5ec962f651991d34d6b1d0f50537072d1f9459dc60c0c33de73c33b7"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/PostsModule.html" data-type="entity-link" >PostsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-PostsModule-376f8c00a3e87646975c6945a69dcf05f207065ffddf970abe8e1ad753f264ab5bd4c2ca4b1c88d0db55405c4413c4f972c62efadf9f239587e86ba776d32e16"' : 'data-bs-target="#xs-controllers-links-module-PostsModule-376f8c00a3e87646975c6945a69dcf05f207065ffddf970abe8e1ad753f264ab5bd4c2ca4b1c88d0db55405c4413c4f972c62efadf9f239587e86ba776d32e16"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-PostsModule-376f8c00a3e87646975c6945a69dcf05f207065ffddf970abe8e1ad753f264ab5bd4c2ca4b1c88d0db55405c4413c4f972c62efadf9f239587e86ba776d32e16"' :
                                            'id="xs-controllers-links-module-PostsModule-376f8c00a3e87646975c6945a69dcf05f207065ffddf970abe8e1ad753f264ab5bd4c2ca4b1c88d0db55405c4413c4f972c62efadf9f239587e86ba776d32e16"' }>
                                            <li class="link">
                                                <a href="controllers/PostsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PostsModule-376f8c00a3e87646975c6945a69dcf05f207065ffddf970abe8e1ad753f264ab5bd4c2ca4b1c88d0db55405c4413c4f972c62efadf9f239587e86ba776d32e16"' : 'data-bs-target="#xs-injectables-links-module-PostsModule-376f8c00a3e87646975c6945a69dcf05f207065ffddf970abe8e1ad753f264ab5bd4c2ca4b1c88d0db55405c4413c4f972c62efadf9f239587e86ba776d32e16"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PostsModule-376f8c00a3e87646975c6945a69dcf05f207065ffddf970abe8e1ad753f264ab5bd4c2ca4b1c88d0db55405c4413c4f972c62efadf9f239587e86ba776d32e16"' :
                                        'id="xs-injectables-links-module-PostsModule-376f8c00a3e87646975c6945a69dcf05f207065ffddf970abe8e1ad753f264ab5bd4c2ca4b1c88d0db55405c4413c4f972c62efadf9f239587e86ba776d32e16"' }>
                                        <li class="link">
                                            <a href="injectables/PostsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-0e818d9689aa7bd86e5b73a417e9893c4a91572f141505990c276699f420c2d371a0878637828a7195debfb1739b02bd324cd3667cdf6edbe2af2087ecb36018"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-0e818d9689aa7bd86e5b73a417e9893c4a91572f141505990c276699f420c2d371a0878637828a7195debfb1739b02bd324cd3667cdf6edbe2af2087ecb36018"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-0e818d9689aa7bd86e5b73a417e9893c4a91572f141505990c276699f420c2d371a0878637828a7195debfb1739b02bd324cd3667cdf6edbe2af2087ecb36018"' :
                                            'id="xs-controllers-links-module-UsersModule-0e818d9689aa7bd86e5b73a417e9893c4a91572f141505990c276699f420c2d371a0878637828a7195debfb1739b02bd324cd3667cdf6edbe2af2087ecb36018"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-0e818d9689aa7bd86e5b73a417e9893c4a91572f141505990c276699f420c2d371a0878637828a7195debfb1739b02bd324cd3667cdf6edbe2af2087ecb36018"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-0e818d9689aa7bd86e5b73a417e9893c4a91572f141505990c276699f420c2d371a0878637828a7195debfb1739b02bd324cd3667cdf6edbe2af2087ecb36018"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-0e818d9689aa7bd86e5b73a417e9893c4a91572f141505990c276699f420c2d371a0878637828a7195debfb1739b02bd324cd3667cdf6edbe2af2087ecb36018"' :
                                        'id="xs-injectables-links-module-UsersModule-0e818d9689aa7bd86e5b73a417e9893c4a91572f141505990c276699f420c2d371a0878637828a7195debfb1739b02bd324cd3667cdf6edbe2af2087ecb36018"' }>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#controllers-links"' :
                                'data-bs-target="#xs-controllers-links"' }>
                                <span class="icon ion-md-swap"></span>
                                <span>Controllers</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="controllers-links"' : 'id="xs-controllers-links"' }>
                                <li class="link">
                                    <a href="controllers/AppController.html" data-type="entity-link" >AppController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/AuthController.html" data-type="entity-link" >AuthController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/PostsController.html" data-type="entity-link" >PostsController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/UsersController.html" data-type="entity-link" >UsersController</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/CreatePostDto.html" data-type="entity-link" >CreatePostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePostMetaOption.html" data-type="entity-link" >CreatePostMetaOption</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/GetUserParamsDto.html" data-type="entity-link" >GetUserParamsDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchPostDto.html" data-type="entity-link" >PatchPostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchUserDto.html" data-type="entity-link" >PatchUserDto</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AppService.html" data-type="entity-link" >AppService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PostsService.html" data-type="entity-link" >PostsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UsersService.html" data-type="entity-link" >UsersService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});