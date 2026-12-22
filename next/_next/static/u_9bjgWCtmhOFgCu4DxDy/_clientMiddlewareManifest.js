self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^\\/sindikat-prototypes\\/next(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!api\\/|_next\\/).*))(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/((?!api/|_next/).*)"
  },
  {
    "regexp": "^\\/sindikat-prototypes\\/next(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/(api|_next))(?:\\/((?:[^\\/#\\?]+?)(?:\\/(?:[^\\/#\\?]+?))*))?\\/(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/:namespace(api|_next)/:path*/"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()