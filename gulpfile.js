"use strict";

// Load plugins
const autoprefixer = require("gulp-autoprefixer");
const browsersync = require("browser-sync").create();
const cleanCSS = require("gulp-clean-css");
const del = require("del");
const gulp = require("gulp");
const header = require("gulp-header");
const merge = require("merge-stream");
const plumber = require("gulp-plumber");
const rename = require("gulp-rename");
const sass = require("gulp-sass");
const uglify = require("gulp-uglify");

// Load package.json for banner
const pkg = require("./package.json");

// Set the banner content
const banner = [
  "/*!\n",
  " * <%= pkg.title %> v<%= pkg.version %> (<%= pkg.homepage %>)\n",
  " * Copyright 2013-" + new Date().getFullYear(),
  " <%= pkg.author %>\n",
  " * Licensed under <%= pkg.license %>\n",
  " */\n",
  "\n",
].join("");

// BrowserSync
function browserSync(done) {
  browsersync.init({
    server: {
      baseDir: "./",
    },
    port: 3000,
  });
  done();
}

// BrowserSync reload
function browserSyncReload(done) {
  browsersync.reload();
  done();
}

// Clean vendor
function clean() {
  return del(["./vendor/"]);
}

// Bring third party dependencies from node_modules into root vendor directory
function modules() {
  const bootstrap = gulp
    .src("./node_modules/bootstrap/dist/**/*")
    .pipe(gulp.dest("./vendor/bootstrap"));
  const fontAwesomeCSS = gulp
    .src("./node_modules/@fortawesome/fontawesome-free/css/**/*")
    .pipe(gulp.dest("./vendor/fontawesome-free/css"));
  const fontAwesomeWebfonts = gulp
    .src("./node_modules/@fortawesome/fontawesome-free/webfonts/**/*")
    .pipe(gulp.dest("./vendor/fontawesome-free/webfonts"));
  const jqueryEasing = gulp
    .src("./node_modules/jquery.easing/*.js")
    .pipe(gulp.dest("./vendor/jquery-easing"));
  const jquery = gulp
    .src(["./node_modules/jquery/dist/*", "!./node_modules/jquery/dist/core.js"])
    .pipe(gulp.dest("./vendor/jquery"));
  const simpleLineIconsFonts = gulp
    .src("./node_modules/simple-line-icons/fonts/**")
    .pipe(gulp.dest("./vendor/simple-line-icons/fonts"));
  const simpleLineIconsCSS = gulp
    .src("./node_modules/simple-line-icons/css/**")
    .pipe(gulp.dest("./vendor/simple-line-icons/css"));

  return merge(
    bootstrap,
    fontAwesomeCSS,
    fontAwesomeWebfonts,
    jquery,
    jqueryEasing,
    simpleLineIconsFonts,
    simpleLineIconsCSS
  );
}

// CSS tasks across root hub, /dev, and /3d sections
function css() {
  const devCss = gulp
    .src("./dev/scss/**/*.scss")
    .pipe(plumber())
    .pipe(
      sass({
        outputStyle: "expanded",
        includePaths: "./node_modules",
      })
    )
    .on("error", sass.logError)
    .pipe(
      autoprefixer({
        cascade: false,
      })
    )
    .pipe(header(banner, { pkg }))
    .pipe(gulp.dest("./dev/css"))
    .pipe(rename({ suffix: ".min" }))
    .pipe(cleanCSS())
    .pipe(gulp.dest("./dev/css"))
    .pipe(browsersync.stream());

  const brandCss = gulp
    .src(["./assets/css/*.css", "!./assets/css/*.min.css"])
    .pipe(plumber())
    .pipe(cleanCSS())
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest("./assets/css"))
    .pipe(browsersync.stream());

  const custom3dCss = gulp
    .src(["./3d/assets/css/*.css", "!./3d/assets/css/*.min.css"])
    .pipe(plumber())
    .pipe(cleanCSS())
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest("./3d/assets/css"))
    .pipe(browsersync.stream());

  return merge(devCss, brandCss, custom3dCss);
}

// JS tasks across root hub, /dev, and /3d sections
function js() {
  const devJs = gulp
    .src(["./dev/js/*.js", "!./dev/js/*.min.js"])
    .pipe(plumber())
    .pipe(uglify())
    .pipe(header(banner, { pkg }))
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest("./dev/js"))
    .pipe(browsersync.stream());

  const brandJs = gulp
    .src(["./assets/js/*.js", "!./assets/js/*.min.js"])
    .pipe(plumber())
    .pipe(uglify())
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest("./assets/js"))
    .pipe(browsersync.stream());

  const custom3dJs = gulp
    .src(["./3d/assets/js/*.js", "!./3d/assets/js/*.min.js"])
    .pipe(plumber())
    .pipe(uglify())
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest("./3d/assets/js"))
    .pipe(browsersync.stream());

  return merge(devJs, brandJs, custom3dJs);
}

// Watch files across root and all sub-sections
function watchFiles() {
  gulp.watch(["./dev/scss/**/*", "./assets/css/*.css", "!./assets/css/*.min.css", "./3d/assets/css/*.css", "!./3d/assets/css/*.min.css"], css);
  gulp.watch(["./dev/js/*.js", "!./dev/js/*.min.js", "./assets/js/*.js", "!./assets/js/*.min.js", "./3d/assets/js/*.js", "!./3d/assets/js/*.min.js"], js);
  gulp.watch(["./index.html", "./dev/**/*.html", "./3d/**/*.html"], browserSyncReload);
}

// Define complex tasks
const vendor = gulp.series(clean, modules);
const build = gulp.series(vendor, gulp.parallel(css, js));
const watch = gulp.series(build, gulp.parallel(watchFiles, browserSync));

// Export tasks
exports.css = css;
exports.js = js;
exports.clean = clean;
exports.vendor = vendor;
exports.build = build;
exports.watch = watch;
exports.default = build;
