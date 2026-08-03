// Metro's own tsconfig-paths support has proven unreliable for the "@/*"
// alias in this project (works under `expo export` and `expo start --web`,
// fails under the plain native dev server with "Unable to resolve
// @/navigation/RootNavigator"). babel-plugin-module-resolver rewrites the
// alias to a relative import at transform time instead, which is a much
// better-tested mechanism and doesn't depend on that Metro feature at all.
// tsconfig.json keeps its own "paths" entry too, for the TypeScript
// compiler and editor tooling; the two are independent of each other.
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['.'],
          alias: { '@': './src' },
        },
      ],
    ],
  };
};
